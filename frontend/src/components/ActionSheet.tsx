import type { NodeKind } from "./CreateWorkflow";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Input } from "./ui/input";
import type { TradingMetadata } from "@/nodes/actions/Lighter";

export const SUPPORTED_ASSETS = ["BTC", "ETH", "SOL"] as const;

const SUPPORTED_ACTION = [
  { id: "hyperliquid", title: "Hyperliquid" },
  { id: "lighter", title: "Lighter" },
  { id: "backpack", title: "Backpack" },
];

export const ActionSheet = ({
  onSelect,
}: {
  onSelect: (kind: NodeKind, metadata: TradingMetadata) => void;
}) => {
  const [metadata, setMetadata] = useState<TradingMetadata>({
    type: "LONG",
    symbol: "BTC",
    qty: 0,
  });

  const [selectedAction, setSelectedAction] = useState(
    SUPPORTED_ACTION[0].id
  );

  const showTradingFields =
    selectedAction === "hyperliquid" ||
    selectedAction === "lighter" ||
    selectedAction === "backpack";

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open</Button>
      </SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Action</SheetTitle>

          <SheetDescription>
            <Select
              value={selectedAction}
              onValueChange={(value) => setSelectedAction(value)}
            >
              <SelectTrigger className="w-full mt-3">
                <SelectValue placeholder="Select action" />
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  {SUPPORTED_ACTION.map(({ id, title }) => (
                    <SelectItem key={id} value={id}>
                      {title}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            {showTradingFields && (
              <div className="mt-6 space-y-4">

                {/* TYPE */}
                <div>
                  <div className="pb-1">Type</div>
                  <Select
                    value={metadata.type}
                    onValueChange={(value) =>
                      setMetadata((m) => ({
                        ...m,
                        type: value.toUpperCase() as "LONG" | "SHORT",
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="LONG">LONG</SelectItem>
                      <SelectItem value="SHORT">SHORT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* SYMBOL */}
                <div>
                  <div className="pb-1">Symbol</div>
                  <Select
                    value={metadata.symbol}
                    onValueChange={(value) =>
                      setMetadata((m) => ({ ...m, symbol: value as any }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select symbol" />
                    </SelectTrigger>

                    <SelectContent>
                      {SUPPORTED_ASSETS.map((asset) => (
                        <SelectItem key={asset} value={asset}>
                          {asset}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* QTY */}
                <div>
                  <div className="pb-1">Qty</div>
                  <Input
                    type="number"
                    value={metadata.qty}
                    onChange={(e) =>
                      setMetadata((m) => ({
                        ...m,
                        qty: Number(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>
            )}
          </SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <Button onClick={() => onSelect(selectedAction, metadata)}>
            Create Trigger
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
