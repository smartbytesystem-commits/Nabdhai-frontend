import axiosInstance from "./axiosInstance";

const extensionFor = (type = "") => {
  if (type.includes("mp4")) return "mp4";
  if (type.includes("ogg")) return "ogg";
  return "webm";
};

export const speechApi = {
  transcribe: async (blob, language = "ar") => {
    const form = new FormData();
    form.append("audio", blob, `voice.${extensionFor(blob.type)}`);
    form.append("language", language);
    return (await axiosInstance.post("/Speech/transcribe", form)).data;
  },
};
