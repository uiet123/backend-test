const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL ?? "http://localhost:4001";
const USER_SERVICE_URL = process.env.USER_SERVICE_URL ?? "http://localhost:4002";

type GatewayResponse = {
  service: string;
  message: string;
  routes: string[];
};

type ProxyResponse = {
  status: number;
  data: unknown;
};

async function proxyGet(url: string): Promise<ProxyResponse> {
  const response = await fetch(url);
  const data = await response.json();

  return {
    status: response.status,
    data,
  };
}

export function getGatewayInfo(): GatewayResponse {
  return {
    service: "api-gateway",
    message: "Gateway is running",
    routes: ["/auth/login", "/users"],
  };
}

export function fetchAuthLogin(): Promise<ProxyResponse> {
  return proxyGet(`${AUTH_SERVICE_URL}/auth/login`);
}

export function fetchUsers(): Promise<ProxyResponse> {
  return proxyGet(`${USER_SERVICE_URL}/users`);
}
