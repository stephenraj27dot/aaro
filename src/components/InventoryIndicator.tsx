import { useState, useEffect } from "react";
import { useDatabase } from "@/context/DatabaseContext";
import { AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface InventoryIndicatorProps {
  productId: string;
}

const InventoryIndicator = ({ productId }: InventoryIndicatorProps) => {
  const { products } = useDatabase();
  const [inventoryStatus, setInventoryStatus] = useState<{
    level: 'high' | 'medium' | 'low' | 'out';
    message: string;
    icon: JSX.Element;
  } | null>(null);

  useEffect(() => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const inventory = product.inventory;
    
    if (inventory === 0) {
      setInventoryStatus({
        level: 'out',
        message: 'Out of Stock',
        icon: <AlertTriangle className="w-4 h-4" />
      });
    } else if (inventory <= 10) {
      setInventoryStatus({
        level: 'low',
        message: 'Low Stock - Order Soon',
        icon: <AlertTriangle className="w-4 h-4" />
      });
    } else if (inventory <= 25) {
      setInventoryStatus({
        level: 'medium',
        message: 'Limited Stock',
        icon: <Clock className="w-4 h-4" />
      });
    } else {
      setInventoryStatus({
        level: 'high',
        message: 'In Stock',
        icon: <CheckCircle className="w-4 h-4" />
      });
    }
  }, [productId, products]);

  if (!inventoryStatus) return null;

  const statusStyles = {
    high: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200",
    low: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-200",
    out: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200"
  };

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusStyles[inventoryStatus.level]}`}>
      {inventoryStatus.icon}
      <span>{inventoryStatus.message}</span>
    </div>
  );
};

export default InventoryIndicator;