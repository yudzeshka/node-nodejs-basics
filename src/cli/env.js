const parseEnv = () => {
  const rssEnvVars = {};

  for (const [key, value] of Object.entries(process.env)) {
    if (key.startsWith("RSS_")) {
      rssEnvVars[key] = value;
    }
  }

  const result = Object.entries(rssEnvVars)
    .map(([key, value]) => `${key}=${value}`)
    .join("; ");

  console.log(result);
};

parseEnv();
