import useBoundStore from "@/src/store/useBoundStore";
import { useEffect, useState } from "react";

const useCheckAuth = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      await useBoundStore.getState().loadSession();
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  return { isLoading };
};

export default useCheckAuth;
