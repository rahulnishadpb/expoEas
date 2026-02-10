const { SecretsManagerClient, GetSecretValueCommand } = require("@aws-sdk/client-secrets-manager");
const fs = require("fs");
const ARN_CONFIG = require("../../arnConfig");

const REGION = ARN_CONFIG.region;

const client = new SecretsManagerClient({
   region: REGION,
});

const params = {
   SecretId: ARN_CONFIG.arn,
};

async function retrieveAndStoreSecrets() {
   try {
      console.log("Retrieving secrets from Secrets Manager",params);
      const command = new GetSecretValueCommand(params);
      const data = await client.send(command);
      // Parse the  secret string
      const secretsJSON = JSON.parse(data.SecretString);
      let secretsString = "";
      Object.keys(secretsJSON).forEach((key) => {
         // secretsString += `${key}=${secretsJSON[key]}\n`;
         secretsString += `${key}="${secretsJSON[key]?.replace(/\n/g, '\\n')}"\n`;
         global[key] = secretsJSON[key];
      });

      // Write to .env file at root level of project:
      fs.writeFile(".env", secretsString, (err) => {
         if (err) {
            console.error(err);
            return;
         }
         console.log("Secrets written to .env file");
      });
   } catch (err) {
      console.error("[retrieveAndStoreSecrets]", err);
   } finally {
      client.destroy();
      console.log("SecretsManagerClient destroyed");
   }
}

retrieveAndStoreSecrets();
