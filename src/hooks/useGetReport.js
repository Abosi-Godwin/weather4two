import { useMutation } from "@tanstack/react-query";
import { getAdviceApi } from "../api/weatherAdvisor";
export const useGetReport = () => {
    const {
        mutate: getReport,
        data: report,
        isError,
        isPending: gettingReport,
        isSuccess
    } = useMutation({
        mutationFn: getAdviceApi
    });
  
    return { report, getReport, isError, gettingReport, isSuccess };
};
