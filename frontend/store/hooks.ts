import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// Tipleri önceden bağlanmış dispatch ve selector.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();