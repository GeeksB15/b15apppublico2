
var config = {
    databaseConnectionType: "server",
    structureDatabase: "GeeksPlat15A",
    serverAddress: "https://api.b15.com.br/sql/srv5"
};

// req 201239: rotas blindadas da API 15A (/ExecuteSQLFront e /ExecuteAllSQLFront) exigem o token da sessão.
// Dentro do B15 App vale o token do app (localStorage "usuario"); no erp.b15/optisoul, o que o Login devolve
// (localStorage "dadosUsuario".Token).
function Geeks15aToken() {
    try { var u = JSON.parse(localStorage.getItem("usuario") || "null"); if (u && u.token) return u.token; } catch (e) { }
    try { var d = JSON.parse(localStorage.getItem("dadosUsuario") || "null"); if (d && d.Token) return d.Token; } catch (e) { }
    return "";
}
