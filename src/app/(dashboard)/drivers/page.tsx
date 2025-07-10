import HeaderWrapper from "@/components/headerWrapper";
import DriversComponent from "@/components/drivers";

const Drivers = () => {
  return (
    <HeaderWrapper
      title="Drivers"
      buttonTitle="Add Driver"
      link="/drivers/add-driver"
    >
      <DriversComponent />
    </HeaderWrapper>
  );
};

export default Drivers;
