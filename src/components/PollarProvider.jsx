import { PollarProvider as Provider } from "@pollar/react";
import "@pollar/react/styles.css";

export default function PollarProvider({ children }) {
    return (
        <Provider
            client={{
                apiKey: import.meta.env.VITE_POLLAR_KEY,
            }}
            appConfig={{}}
        >
            {children}
        </Provider>
    );
}