// Line 1: Bybit CVD (Blue)
// This tracks the volume delta for Bybit Inverse
line(cum(BYBIT:BTCUSD.vbuy - BYBIT:BTCUSD.vsell), title="Bybit CVD", color="#3b82f6", linewidth=2)

// Line 2: Binance Aggregated CVD (Yellow)
// This tracks the volume delta for Binance USDT Futures + Perp
line(cum((BINANCE_FUTURES:btcusdt.vbuy + BINANCE_FUTURES:btcusd_perp.vbuy) - (BINANCE_FUTURES:btcusdt.vsell + BINANCE_FUTURES:btcusd_perp.vsell)), title="Binance Agg CVD", color="#facc15", linewidth=2)
