import {useDispatch,useSelector,type TypedUseSelectorHook} from 'react-redux';
import type {RootState,AppDispatch} from '../../app/store';
export const useAppDispatch=()=>useDispatch<AppDispatch>();
export const useAppSelector:TypedUseSelectorHook<RootState>=useSelector;
export const useUnseen=()=>useAppSelector(s=>s.notifications.filter(n=>!n.read).length);
