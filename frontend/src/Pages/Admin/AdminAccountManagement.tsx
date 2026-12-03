import Page from "../../Components/Page";
import { useAuth } from "../../Context/Authentication";
import { UserTable } from "../../Components/UserTable";

type AdminAccountPageProps = {
  //isLoggedIn: boolean; 
}

function AdminAccountPage({ }: AdminAccountPageProps) {
  return (
    <Page requiresAccount={true} requiredPermission={"CREATE_USERS"}>
      <h1>Account Management</h1>
      <UserTable />
    </Page>
  );
}

export default AdminAccountPage;
