import { useState } from "react";

export function useRefresh(fetchFuncao) {
  const [refreshing, setRefreshing] = useState(false);

  async function onRefresh() {
    setRefreshing(true);
    await fetchFuncao();
    setRefreshing(false);
  }

  return { refreshing, onRefresh };
}
