import { Provider } from "@/components/ui/provider"
import { LoginCard } from "./components/LoginCard"
import { login } from "@/services/login";

function App() {
  return (
    <>
      <Provider>
        <LoginCard login={login} />
      </Provider>
    </>
  )
}

export default App
