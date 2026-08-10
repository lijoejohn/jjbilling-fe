import { useState, useEffect, useCallback } from "react";
import { BaseURL } from "../constants";

type FetchProps = {
  postData: { userName: string; passWord: string };
  trigger: boolean;
};

export const UseFetch = ({ postData, trigger }: FetchProps) => {
  const [data, setData] = useState<any>();
  const [loading, setLoading] = useState(true);
  const [_, setError] = useState();
  //trigger error for ErrorBoundary
  const throwError = useCallback(
    (e: TypeError) => {
      setError(() => {
        throw e;
      });
    },
    [setError]
  );

  const requestPayload = { ...postData };
  const requestOptions = {
    method: "POST",
    headers: new Headers({ "content-type": "application/json" }),
    body: JSON.stringify(requestPayload),
  };
  const url = `${BaseURL}/login`;

  async function FetchURL() {
    const response = await fetch(url, requestOptions);
    if (response.ok) {
      const data = await response.json();
      setData(data as any);
      setLoading(false);
      return data;
    } else if (response.status === 401) {
      //unknown answer case
      setLoading(false);
      return null;
    }
    return Promise.reject(response);
  }
  //triger api when the request param changes
  useEffect(() => {
    if (trigger) FetchURL().catch((e) => throwError(e));
  }, [trigger]);
  // when api finishes fetch call the callbacl function

  return [loading, data];
};

export default UseFetch;
