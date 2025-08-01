import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PolicyEffect } from "@/lib/utils/enums/policyEffect";
import {
  createPolicy,
  attachPolicyRules,
  patchPolicyRules,
  updatePolicy,
} from "@/lib/api/api";
import { formatText, normalizeEditData } from "@/lib/utils";
import {
  ActionItem,
  PolicyFormValues,
  ResourceGroup,
} from "@/interfaces/policies";
import { useParams, useRouter } from "next/navigation";

type CreatePolicyFormProps = {
  policies?: any;
  groupedResources: ResourceGroup[];
  isCreate?: boolean;
  accessPolicy?: any;
};

const CreatePolicyForm = ({
  policies,
  groupedResources,
  isCreate,
  accessPolicy,
}: CreatePolicyFormProps) => {
  const { register, handleSubmit, reset } = useForm<PolicyFormValues>();
  const [selectedResources, setSelectedResources] = useState<number[]>([]);
  const [selectedRules, setSelectedRules] = useState<Record<number, string[]>>(
    {},
  );
  const [selectedEffects, setSelectedEffects] = useState<
    Record<number, PolicyEffect>
  >({});
  const [selectedConditions, setSelectedConditions] = useState<
    Record<number, number[]>
  >({});
  const router = useRouter();

  // Initialize form (edit mode)
  useEffect(() => {
    if (policies?.items) {
      const {
        selectedResources,
        selectedRules,
        selectedEffects,
        selectedConditions,
      } = normalizeEditData(policies.items, groupedResources);

      setSelectedResources(selectedResources);
      setSelectedRules(selectedRules);
      setSelectedEffects(selectedEffects);
      setSelectedConditions(selectedConditions);

      reset({
        title: accessPolicy.title || "",
        description: accessPolicy.description || "",
      });
    }
  }, [accessPolicy, groupedResources, reset, policies]);

  const toggleResource = (id: number) => {
    const isSelected = selectedResources.includes(id);
    const updated = isSelected
      ? selectedResources.filter((r) => r !== id)
      : [...selectedResources, id];
    setSelectedResources(updated);

    if (isSelected) {
      setSelectedRules((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
      setSelectedEffects((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    }
  };

  const toggleRule = (resourceId: number, ruleName: string) => {
    const current = selectedRules[resourceId] || [];
    const updated = current.includes(ruleName)
      ? current.filter((r) => r !== ruleName)
      : [...current, ruleName];

    setSelectedRules((prev) => ({ ...prev, [resourceId]: updated }));
  };

  const toggleCondition = (actionId: number, conditionId: number) => {
    setSelectedConditions((prev) => {
      const current = prev[actionId] || [];
      const updated = current.includes(conditionId)
        ? current.filter((id) => id !== conditionId)
        : [...current, conditionId];
      return { ...prev, [actionId]: updated };
    });
  };

  const handleSelectAllResources = () => {
    if (selectedResources.length === groupedResources.length) {
      setSelectedResources([]);
      setSelectedRules({});
      setSelectedEffects({});
      setSelectedConditions({});
    } else {
      const allIds = groupedResources.map((r) => r.resourceId);
      const newRuleMap: Record<number, string[]> = {};
      groupedResources.forEach((res) => {
        newRuleMap[res.resourceId] = res.actions.map((a) => a.name);
      });
      setSelectedResources(allIds);
      setSelectedRules(newRuleMap);
    }
  };

  const handleSelectAllRules = (
    resourceId: number,
    actionList: ActionItem[],
  ) => {
    const allRuleNames = actionList.map((r) => r.name);
    const current = selectedRules[resourceId] || [];
    const isAllSelected = allRuleNames.every((r) => current.includes(r));
    setSelectedRules((prev) => ({
      ...prev,
      [resourceId]: isAllSelected ? [] : [...allRuleNames],
    }));
  };

  const params = useParams();
  const id = params?.id as string;
  const onSubmit = async (data: PolicyFormValues) => {
    try {
      let policyId = policies?.id; // for edit

      if (isCreate) {
        const created = await createPolicy({
          title: data.title,
          description: data.description,
        });
        policyId = created?.data?.id;
      } else {
        await updatePolicy(id, {
          title: data.title,
          description: data.description,
        });
      }

      const allowActions: {
        resourceActionId: number;
        actionConditionId?: number;
      }[] = [];
      const denyActions: {
        resourceActionId: number;
        actionConditionId?: number;
      }[] = [];

      groupedResources.forEach((resource) => {
        const selectedActionNames = selectedRules[resource.resourceId];
        const effect = selectedEffects[resource.resourceId];
        if (!selectedActionNames || !effect) return;

        resource.actions.forEach((action) => {
          if (!selectedActionNames.includes(action.name)) return;

          const selectedConds = selectedConditions[action.id] || [];
          const entries =
            selectedConds.length > 0
              ? selectedConds.map((conditionId) => ({
                  resourceActionId: action.id,
                  actionConditionId: conditionId,
                }))
              : [{ resourceActionId: action.id }];

          if (effect === PolicyEffect.Allow) {
            allowActions.push(...entries);
          } else {
            denyActions.push(...entries);
          }
        });
      });

      const payload = {
        allowActions,
        denyActions,
      };

      if (isCreate) {
        await attachPolicyRules({ policyId, ...payload });
      } else {
        await patchPolicyRules(id, payload);
      }

      console.log(
        `Policy ${isCreate ? "created" : "updated"} and rules attached successfully.`,
      );
      router.back();
    } catch (error) {
      console.error(
        "Failed to create or update policy and attach rules:",
        error,
      );
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-h8 text-b4">
            Policy Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register("title", { required: "Policy name is required" })}
            type="text"
            className="bg-[#F2F2F2] rounded-md py-3 px-4 text-h8 text-b4"
          />
          <label className="text-h8 text-b4">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            className="bg-[#F2F2F2] rounded-md py-3 px-4 text-h8 text-b4"
          />
        </div>

        <div>
          <label className="text-h8 text-b4 mb-2">Resources & Rules</label>
          <div className="mb-3">
            <input
              type="checkbox"
              id="selectAllResources"
              checked={selectedResources.length === groupedResources.length}
              onChange={handleSelectAllResources}
            />
            <label
              htmlFor="selectAllResources"
              className="ml-2 text-b4 text-h9"
            >
              Select All Resources
            </label>
          </div>

          {groupedResources.map((res) => (
            <div
              key={res.resourceId}
              className="border p-4 rounded-md mb-4 bg-[#f9f9f9]"
            >
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  checked={selectedResources.includes(res.resourceId)}
                  onChange={() => toggleResource(res.resourceId)}
                  id={`res-${res.resourceId}`}
                />
                <label
                  htmlFor={`res-${res.resourceId}`}
                  className="ml-2 text-b4 font-semibold"
                >
                  {formatText(res.resourceName)}
                </label>
              </div>

              {selectedResources.includes(res.resourceId) && (
                <div className="ml-4">
                  <div className="mb-1">
                    <input
                      type="checkbox"
                      id={`select-all-${res.resourceId}`}
                      checked={
                        (selectedRules[res.resourceId] || []).length ===
                        res.actions.length
                      }
                      onChange={() =>
                        handleSelectAllRules(res.resourceId, res.actions)
                      }
                    />
                    <label
                      htmlFor={`select-all-${res.resourceId}`}
                      className="ml-2 text-h9"
                    >
                      Select All Rules
                    </label>
                  </div>

                  <div className="flex flex-col gap-3 mt-2">
                    {res.actions.map((action) => (
                      <div key={action.id}>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            id={`rule-${res.resourceId}-${action.name}`}
                            checked={(
                              selectedRules[res.resourceId] || []
                            ).includes(action.name)}
                            onChange={() =>
                              toggleRule(res.resourceId, action.name)
                            }
                          />
                          <span className="ml-2 text-h9">
                            {formatText(action.name)}
                          </span>
                        </label>

                        {action.actionCondition.length > 0 && (
                          <div className="ml-6 mt-1 flex flex-col gap-2">
                            {action.actionCondition.map((cond) => (
                              <label
                                key={cond.id}
                                className="flex items-center gap-2 text-sm text-gray-600"
                              >
                                <input
                                  type="checkbox"
                                  checked={
                                    typeof cond.id === "number"
                                      ? selectedConditions[action.id]?.includes(
                                          cond.id,
                                        ) || false
                                      : false
                                  }
                                  onChange={() => {
                                    if (typeof cond.id === "number") {
                                      toggleCondition(action.id, cond.id);
                                    }
                                  }}
                                />
                                {formatText(cond.label)}
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedResources.includes(res.resourceId) && (
                <div className="mt-4">
                  <label className="block text-h9 font-semibold mb-2">
                    Effect
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name={`effect-${res.resourceId}`}
                        value={PolicyEffect.Allow}
                        checked={
                          selectedEffects[res.resourceId] === PolicyEffect.Allow
                        }
                        onChange={() =>
                          setSelectedEffects((prev) => ({
                            ...prev,
                            [res.resourceId]: PolicyEffect.Allow,
                          }))
                        }
                      />
                      <span className="ml-2 text-h9">Allow</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name={`effect-${res.resourceId}`}
                        value={PolicyEffect.Deny}
                        checked={
                          selectedEffects[res.resourceId] === PolicyEffect.Deny
                        }
                        onChange={() =>
                          setSelectedEffects((prev) => ({
                            ...prev,
                            [res.resourceId]: PolicyEffect.Deny,
                          }))
                        }
                      />
                      <span className="ml-2 text-h9">Deny</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div>
          <Button
            type="submit"
            className="bg-[#30D5C8] hover:bg-chart-3 px-8 h-10 text-h3 font-bold text-white rounded-lg"
          >
            {isCreate ? "Create" : "Update"}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default CreatePolicyForm;
