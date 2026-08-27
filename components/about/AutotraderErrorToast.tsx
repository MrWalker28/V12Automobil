"use client";

import { useEffect } from "react";
import { toast } from "@/components/ui/toast";

export default function AutotraderErrorToast({ message }: { message: string }) {
  useEffect(() => {
    toast.add({
      title: "Couldn't load previously sold vehicles",
      description: message,
      type: "error",
    });
  }, [message]);

  return null;
}
