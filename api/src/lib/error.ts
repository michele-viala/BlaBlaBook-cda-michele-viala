/*class mère pour toute les erreurs HTTP personnalisées
-> on étend la classe native Error pour ajouter un code de statut HTTP*/
export class HttpClientError extends Error {
    status: number;
  
    constructor(message: string, status: number) {
      super(message);
      this.status = status;
    }
  }

  //400 : requête malformée ou invalide
  export class BadRequestError extends HttpClientError {
    constructor(message: string) {
      super(message, 400);
    }
  }
  
  //401 : l'utilisateur n'est pas authentifié
  export class UnauthorizedError extends HttpClientError {
    constructor(message: string) {
      super(message, 401);
    }
  }
  
  //403 : l'utilisateur n'a pas les droits nécessaires pour accéder à la ressource
  export class ForbiddenError extends HttpClientError {
    constructor(message: string) {
      super(message, 403);
    }
  }
  
  //La ressource demandée n'existe pas
  export class NotFoundError extends HttpClientError {
    constructor(message: string) {
      super(message, 404);
    }
  }
  
  //409 : La requête entre en conflit avec l'état actuel du serveur
  export class ConflictError extends HttpClientError {
    constructor(message: string) {
      super(message, 409);
    }
  }