export class UrlData {
    public static urlBase = 'http://localhost:8090';
    public static urlUserHome = '/users/home';
    public static createUserUrl = '/users/create';
    public static getUsers = '/users/';
    public static getCities = '/city/';
    public static getGenders = '/gender/';
    public static updateUserUrl = '/users/update';
    public static deleteUserUrl = '/users/delete';
    public static addTransactionUrl = '/transactions/add';
    public static updateTransactionUrl = '/transactions/update';
    public static deleteTransactionUrl = '/transactions/delete';
    public static getTransactionUrl = '/transaction/';
    public static authUserUrl = '/auth/login';
    public static homeUrlBase = 'http://localhost:8080/transaction-dispute-portal-0.0.1-SNAPSHOT';
    public static homeUrl = '/users/home';
    public static createDisputeTransactionUrl= '/disputes/create';
    public static getDisputeTransactionsUrl= '/disputes/';
    public static updateDisputeTransactionUrl= '/disputes/update';
    public static deleteDisputeTransactionUrl= '/disputes/delete';
    public static updateNotificationUrl = '/notification/update'
    public static getTransactionUsernameUrl = '/transactions/username/';
    public static refreshTokenUrl = '/auth/refreshToken'
}