import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";
export function DeliveryOptions({deliveryOptions , cartItem}) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">
        Choose a delivery option:
      </div>
      {deliveryOptions.map((deliveryoption) => {

        let priceString = 'Free Shipping';

        if (deliveryoption.priceCents > 0) {
          priceString = `${formatMoney(deliveryoption.priceCents)} - shipping`
        }
        return (
          <div
            key={deliveryoption.id} className="delivery-option">
            <input type="radio" defaultChecked={deliveryoption.id === cartItem.deliveryoptionId}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`} />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryoption.estimatedDeliveryTimeMs).format('dddd,MMMM D')}
              </div>
              <div className="delivery-option-price">
                {priceString}
              </div>
            </div>
          </div>
        )
      })}

    </div>
  )
}