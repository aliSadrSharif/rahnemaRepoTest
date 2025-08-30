// store/modalData.ts
import { create } from "zustand";

type NewPostPhotosState = {
  images: File[];
  addImages: (files: File[]) => void;
  removeImage: (index: number) => void;
  resetImages: () => void;
};

export const useNewPostPhotos = create<NewPostPhotosState>((set) => ({
  images: [],
  addImages: (files) =>
    set((state) => ({ images: [...state.images, ...files] })),
  removeImage: (index) =>
    set((state) => ({
      images: state.images.filter((_, i) => i !== index),
    })),
  resetImages: () => set({ images: [] }),
}));

type NewPostCaption = {
  caption: string;
  setCaption: (value: string | ((prev: string) => string)) => void;
  resetCaption: () => void;
};
export const useNewPostCaption = create<NewPostCaption>((set) => ({
  caption: "",
  setCaption: (updater) =>
    set((state) => ({
      caption: typeof updater === "function" ? updater(state.caption) : updater,
    })),
  resetCaption: () => set({ caption: "" }),
}));
