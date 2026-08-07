import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
	node_env: process.env.NODE_ENV,

	port: process.env.PORT,
	database_url: process.env.DATABASE_URL,

	bak_url: process.env.APP_URL,
	frontend_url: process.env.FRONTEND_URL,

	bcrypt: {
		salt_rounds: process.env.BCRYPT_SALT_ROUNDS,
	},

	jwt: {
		access_secret: process.env.JWT_ACCESS_SECRET!,
		refresh_secret: process.env.JWT_REFRESH_SECRET!,
		access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN!,
		refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN!,
	},

	google: {
		client_id: process.env.GOOGLE_CLIENT_ID!,
	},
};
