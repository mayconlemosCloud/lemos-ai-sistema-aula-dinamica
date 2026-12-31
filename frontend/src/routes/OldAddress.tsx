import { Navigate, useLocation } from "react-router";
import { fromOldAddress } from "../lib";

export default function OldAddress() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={fromOldAddress(pathname, search, hash)} replace />;
}
