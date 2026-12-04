(() => {
  let servicesPromise;
  let config = window.APPWRITE_CONFIG || {};
  const ready = () => ['endpoint', 'projectId', 'databaseId', 'tableId'].every((key) => String(config[key] || '').trim());
  async function services() {
    if (!ready()) throw new Error('Сначала укажи параметры проекта Appwrite.');
    if (!servicesPromise) servicesPromise = import('https://cdn.jsdelivr.net/npm/appwrite@29.5.0/+esm').then((sdk) => {
      const client = new sdk.Client().setEndpoint(config.endpoint).setProject(config.projectId);
      return { sdk, client, account: new sdk.Account(client), tables: new sdk.TablesDB(client) };
    });
    return servicesPromise;
  }
  const dbArgs = (rowId) => ({ databaseId: config.databaseId, tableId: config.tableId, rowId });
  async function getRow(userId) {
    const { tables } = await services();
    try { return await tables.getRow(dbArgs(userId)); }
    catch (error) { if (Number(error.code) === 404) return null; throw error; }
  }
  window.CloudSync = {
    isConfigured: ready,
    configure(next) { config = { ...next }; servicesPromise = null; },
    async currentUser() { try { return await (await services()).account.get(); } catch (error) { if ([401, 403].includes(Number(error.code))) return null; throw error; } },
    async signUp(email, password) {
      const { sdk, account } = await services();
      await account.create({ userId: sdk.ID.unique(), email, password });
      return account.createEmailPasswordSession({ email, password });
    },
    async signIn(email, password) { return (await services()).account.createEmailPasswordSession({ email, password }); },
    async signOut() { return (await services()).account.deleteSession({ sessionId: 'current' }); },
    getRow,
    async createRow(userId, snapshot) {
      const { sdk, tables } = await services();
      return tables.createRow({ ...dbArgs(userId), data: { ownerId: userId, snapshot: JSON.stringify(snapshot) }, permissions: [sdk.Permission.read(sdk.Role.user(userId)), sdk.Permission.update(sdk.Role.user(userId)), sdk.Permission.delete(sdk.Role.user(userId))] });
    },
    async updateRow(userId, snapshot) {
      const { tables } = await services();
      return tables.updateRow({ ...dbArgs(userId), data: { ownerId: userId, snapshot: JSON.stringify(snapshot) } });
    },
    parseSnapshot(row) { return JSON.parse(row.snapshot); }
  };
})();
