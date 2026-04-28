import { RouterProvider } from "react-router";
import { routers } from "./router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient()

function App() {


  return (
    <>
      <QueryClientProvider client={queryClient} >
        <RouterProvider router={routers} />
      </QueryClientProvider>
    </>
  );
}

export default App;
