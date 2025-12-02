import { issuer } from "@openauthjs/openauth";
import { CodeProvider } from "@openauthjs/openauth/provider/code";
import { GoogleProvider } from "@openauthjs/openauth/provider/google";
import { MemoryStorage } from "@openauthjs/openauth/storage/memory";
import { CodeUI } from "@openauthjs/openauth/ui/code";
import { subjects } from "./subjects";

export default issuer({
  subjects,
  storage: MemoryStorage({
    persist: "./persist.json",
  }),
  providers: {
    code: CodeProvider(
      CodeUI({
        copy: {
          code_info: "Enviaremos um código para o seu email",
        },
        sendCode: async (claims, code) => {
          console.log(claims.email, code);
        },
      })
    ),
    google: GoogleProvider({
      scopes: ["email", "profile"],
      clientID: Bun.env.GOOGLE_CLIENT_ID,
      clientSecret: Bun.env.GOOGLE_SECRET,
    }),
  },
  async allow() {
    return true;
  },
  success: async (ctx, value) => {
    if (value.provider === "code") {
      return ctx.subject("customer", {
        fiscalID: "5417196215",
        email: "johndoe@gmail.com",
        name: "John Doe",
      });
    }
    if (value.provider === "google") {
      return ctx.subject("employee", {
        email: "johndoe@gmail.com",
        name: "John Doe",
      });
    }

    throw new Error("Invalid provider");
  },
});
