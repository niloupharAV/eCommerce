export interface UnitOfWork {
  runInTransaction(method, args): Promise<any>;
}
