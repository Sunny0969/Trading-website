type BubbleVariant = 'landing' | 'login' | 'wallet'

type BackgroundBubblesProps = {
  variant?: BubbleVariant
}

export default function BackgroundBubbles({
  variant = 'landing',
}: BackgroundBubblesProps) {
  const isWallet = variant === 'wallet'

  return (
    <div className="bg-bubbles" aria-hidden="true">
      <div
        className={`bg-bubble ${
          isWallet ? 'bg-bubble-wallet-topleft' : 'bg-bubble-topleft'
        }`}
      />
      {variant === 'landing' && <div className="bg-bubble bg-bubble-center" />}
      {variant === 'login' && <div className="bg-bubble bg-bubble-login-center" />}
      {variant === 'wallet' && <div className="bg-bubble bg-bubble-wallet-center" />}
      <div
        className={`bg-bubble ${
          isWallet ? 'bg-bubble-wallet-bottomright' : 'bg-bubble-bottomright'
        }`}
      />
    </div>
  )
}
