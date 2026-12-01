const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const certsDir = path.join(__dirname, "..", "certs");

// Create certs directory if it doesn't exist
if (!fs.existsSync(certsDir)) {
  fs.mkdirSync(certsDir, { recursive: true });
}

console.log(
  "🔐 Generating self-signed SSL certificates for local HTTPS development..."
);

try {
  // Generate private key
  execSync(
    `openssl genrsa -out ${path.join(certsDir, "localhost-key.pem")} 2048`,
    { stdio: "inherit" }
  );

  // Generate certificate signing request
  execSync(
    `openssl req -new -x509 -key ${path.join(
      certsDir,
      "localhost-key.pem"
    )} -out ${path.join(
      certsDir,
      "localhost.pem"
    )} -days 365 -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"`,
    { stdio: "inherit" }
  );

  console.log("✅ SSL certificates generated successfully!");
  console.log(`📁 Certificates saved to: ${certsDir}`);
  console.log(
    "\n📝 To use these certificates, add the following to your .env.local:"
  );
  console.log("HTTPS_KEY_PATH=./certs/localhost-key.pem");
  console.log("HTTPS_CERT_PATH=./certs/localhost.pem");
  console.log("\n🚀 Now you can run: npm run dev:https");
} catch (error) {
  console.error("❌ Error generating SSL certificates:", error.message);
  console.log(
    "\n💡 Alternative: You can use mkcert to generate trusted certificates:"
  );
  console.log("1. Install mkcert: https://github.com/FiloSottile/mkcert");
  console.log("2. Run: mkcert -install");
  console.log("3. Run: mkcert localhost");
  console.log("4. Update your .env.local with the generated certificate paths");
}
