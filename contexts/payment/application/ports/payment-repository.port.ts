export interface PaymentRepositoryPort {
  insert(data);
  update(data);
  updateAllToFailed(data);
}
