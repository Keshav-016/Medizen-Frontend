import AuthenticationTemplate from "../components/AuthenticationTemplate";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import ROUTES from "../utils/routes";

const EntryPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <AuthenticationTemplate subHeading="Select Role">
        <h2>How do you wish to continue..</h2>
        <div className=" flex gap-5">
          <Button onClick={() => navigate(ROUTES.PHARMACIST.BASE)}>
            Pharmacist
          </Button>
          <Button onClick={() => navigate(ROUTES.CUSTOMER.BASE)}>Customer</Button>
        </div>
      </AuthenticationTemplate>
    </div>
  );
};

export default EntryPage;
