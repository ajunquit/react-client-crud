import { CustomersPage } from "../features/customers/pages/CustomersPage";
import { CustomerRepoProvider } from "./providers/CustomerRepoProvider";

export default function App() {
  return (
    <CustomerRepoProvider>
      <CustomersPage />
    </CustomerRepoProvider>
  );
}


