import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";

const Routes = () => {
  return (
    <HeaderWrapper
      title="Routes"
      buttonTitle="Add Route"
      link="/routes/add-route"
    >
      <RoutesComponent />
    </HeaderWrapper>
  );
};

export default Routes;
