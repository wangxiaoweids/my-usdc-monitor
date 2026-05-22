import { EthChainId } from "@sentio/sdk/eth";
import { Erc20Processor } from "@sentio/sdk/eth/builtin";

// 这是一个监控 USDC 转账的简单示例
Erc20Processor.bind({
  address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", // USDC 合约地址
  network: EthChainId.ETHEREUM,
})
  .onEventTransfer((event, ctx) => {
    ctx.meter.Counter("usdc_transfer_count").add(1);
    console.log(`检测到一笔 USDC 转账，金额: ${event.args.value}`);
  });

