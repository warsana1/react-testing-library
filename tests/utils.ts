import { rest } from "msw";
import { server } from "./mocks/server";
import {
  CustomTokenExchangeOptions,
  FetcherConfig,
  RedirectConnectAccountOptions,
  TokenEndpointResponse,
  useAuth0,
  User,
} from "@auth0/auth0-react";
import { CustomFetchMinimalOutput, Fetcher } from "@auth0/auth0-spa-js";

export const simulateDelay = (endpoint: string) => {
  server.use(
    rest.get(endpoint, (req, res, ctx) => {
      return res(ctx.delay(1000), ctx.json([]));
    }),
  );
};

export const simulateError = (endpoint: string) => {
  server.use(
    rest.get(endpoint, (req, res, ctx) => {
      return res(ctx.status(500));
    }),
  );
};

type AuthState = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | undefined;
};

export const mockAuthState = (authstate: AuthState) => {
  vi.mocked(useAuth0).mockReturnValue({
    ...authstate,
    getAccessTokenSilently: vi.fn().mockResolvedValue("a"),
    getAccessTokenWithPopup: vi.fn(),
    getIdTokenClaims: vi.fn(),
    exchangeToken: function (
      options: CustomTokenExchangeOptions,
    ): Promise<TokenEndpointResponse> {
      throw new Error("Function not implemented.");
    },
    loginWithRedirect: vi.fn(),
    loginWithPopup: vi.fn(),
    connectAccountWithRedirect: function (
      options: RedirectConnectAccountOptions,
    ): Promise<void> {
      throw new Error("Function not implemented.");
    },
    logout: vi.fn(),
    handleRedirectCallback: vi.fn(),
    getDpopNonce: function (id?: string): Promise<string | undefined> {
      throw new Error("Function not implemented.");
    },
    setDpopNonce: function (nonce: string, id?: string): Promise<void> {
      throw new Error("Function not implemented.");
    },
    generateDpopProof: function (params: {
      url: string;
      method: string;
      accessToken: string;
    }): Promise<string> {
      throw new Error("Function not implemented.");
    },
    createFetcher: function <
      TOutput extends CustomFetchMinimalOutput = Response,
    >(config?: FetcherConfig<TOutput>): Fetcher<TOutput> {
      throw new Error("Function not implemented.");
    },
    error: undefined,
  });
};
