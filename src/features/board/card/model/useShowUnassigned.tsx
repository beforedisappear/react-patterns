import { useLocalStorage } from "../lib/useLocalStorage";

export const useShowUnassined = () => {
    const [showUnassigned, setShowUnassigned] = useLocalStorage("showUnassigned", false);

    return {
        showUnassigned,
        setShowUnassigned,
    };
};
