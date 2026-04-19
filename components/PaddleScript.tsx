import Script from "next/script";

export function PaddleScript() {
  const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
  if (!token) return null;
  return (
    <>
      <Script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (typeof window !== "undefined" && window.Paddle) {
            window.Paddle.Initialize({ token });
          }
        }}
      />
    </>
  );
}
