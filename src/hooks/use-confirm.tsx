"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { ConfirmModal } from "@/components/ui/confirm-modal";

interface ConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
}

interface ConfirmContextType {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextType | undefined>(undefined);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions>({});
  const [resolver, setResolver] = useState<{ resolve: (value: boolean) => void } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const confirm = (options: ConfirmOptions): Promise<boolean> => {
    setOptions(options);
    setIsOpen(true);
    return new Promise((resolve) => {
      setResolver({ resolve });
    });
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    // Resolve synchronously so the caller can start their async action
    if (resolver) resolver.resolve(true);
    // Don't close immediately if the caller might take time, but the caller 
    // is expected to handle their own loading state. Wait, actually we can 
    // close immediately, or the caller can be awaited.
    // For simplicity, we just resolve and close.
    setIsOpen(false);
    setIsLoading(false);
  };

  const handleCancel = () => {
    if (resolver) resolver.resolve(false);
    setIsOpen(false);
  };

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      <ConfirmModal
        isOpen={isOpen}
        onClose={handleCancel}
        onConfirm={handleConfirm}
        title={options.title || "Are you sure?"}
        message={options.message || "This action cannot be undone."}
        confirmText={options.confirmText || "Confirm"}
        cancelText={options.cancelText || "Cancel"}
        destructive={options.destructive ?? true}
        isLoading={isLoading}
      />
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error("useConfirm must be used within a ConfirmProvider");
  }
  return context.confirm;
};
