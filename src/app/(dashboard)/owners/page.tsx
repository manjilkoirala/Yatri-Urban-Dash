import HeaderWrapper from "@/components/headerWrapper";
import OwnersComponent from "@/components/owners";

const Owners = () => {
  return (
    <HeaderWrapper
      title="Owners"
      buttonTitle="Add Owner"
      link="/owners/add-owner"
    >
      <OwnersComponent />
    </HeaderWrapper>
  );
};

export default Owners;
