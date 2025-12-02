import type { NodeKind } from "./CreateWorkflow";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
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
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import type { PriceTriggerMetadata } from "@/nodes/triggers/PriceTrigger";
import type { TimerNodeMetadata } from "@/nodes/triggers/Timer";
import { Input } from "./ui/input";

type NodeMetadata = any;
const SUPPORTED_TRIGGERS = [
  {
    id: "timer",
    title: "Timer",
    description: "Run this trigger every x seconds/minutes",
  },

  {
    id: "price-trigger",
    title: "Price Trigger",
    description:
      "Runs whenever the price goes above or below a certain number for an asset",
  },
];

export const SUPPORTED_ASSETS = ["BTC", "ETH", "SOL"] as const;


export const TriggerSheet = ({
  onSelect,
}: {
  onSelect: (kind: NodeKind, metadata: NodeMetadata) => void;
}) => {
  const [metadata, setMetadata] = useState<
    PriceTriggerMetadata | TimerNodeMetadata
  >({
    time: 3600,
  });
  const [selectedTrigger, setSelectedTrigger] = useState(
    SUPPORTED_TRIGGERS[0].id
  );
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select trigger</SheetTitle>
          <SheetDescription>
            Select the type of trigger that you need
            <Select
              value={selectedTrigger}
              onValueChange={(value) => setSelectedTrigger(value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a fruit" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SUPPORTED_TRIGGERS.map(({ id, title }) => (
                    <>
                      <SelectItem key={id} value={id}>
                        {title}
                        {/* <SelectLabel>{title}</SelectLabel> */}
                      </SelectItem>
                    </>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {selectedTrigger === "timer" && (
              <div>
                <div className="pt-4">
                  Number of seconds after which to run the timer
                </div>
                <Input
                  value={metadata.time}
                  onChange={(e) =>
                    setMetadata((metadata) => ({
                      ...metadata,
                      time: Number(e.target.value),
                    }))
                  }
                ></Input>
              </div>
            )}
            {selectedTrigger === "price-trigger" && (
              <div>
                Price:{" "}
                <Input
                  type="number"
                  onChange={(e) =>
                    setMetadata((m) => ({
                      ...m,
                      price: Number(e.target.value),
                    }))
                  }
                ></Input>
                <Select
                  value={metadata.asset}
                  onValueChange={(value) =>
                    setMetadata((metadata) => ({
                      ...metadata,
                      asset: value,
                    }))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an asset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {SUPPORTED_ASSETS.map((id) => (
                        <>
                          <SelectItem key={id} value={id}>
                            {id}
                          </SelectItem>
                        </>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            )}
          </SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <Button
            onClick={() => {
              onSelect(selectedTrigger, metadata);
            }}
          >
            Create Trigger
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
