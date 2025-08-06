import { Spinner } from "@/components/spinLoader";
import React from "react";

const Loading = () => {
  return (
    <div className="flex justify-center items-center mt-4">
      <Spinner size={"medium"} className="text-gray-500" />
    </div>
  );
};

export default Loading;
