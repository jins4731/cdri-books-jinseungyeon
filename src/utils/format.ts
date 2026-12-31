/** 카카오 API는 절판 등으로 가격이 없으면 price 를 0 으로 줌 */
export const hasPrice = (price: number) => price > 0;

export const formatPrice = (price: number) =>
  hasPrice(price) ? `${price.toLocaleString('ko-KR')}원` : '가격 정보 없음';

/** 할인가가 있으면(sale_price > 0 이고 정가보다 낮으면) 할인 중 */
export const isOnSale = (price: number, salePrice: number) => salePrice > 0 && salePrice < price;
