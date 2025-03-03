import { ButtonColor, ButtonSize, ButtonView } from "./types";

export const BUTTON_COLORS: {
  [View in ButtonView]: {
    [Color in ButtonColor]: string;
  };
} = {
  default: {
    blue: "bg-blue-500 text-white hover:bg-blue-600",
    gray: "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300",
    red: "bg-red-500 text-white hover:bg-red-600",
    white: "bg-white text-gray-700 border-gray-300 hover:bg-gray-100",
  },
  pseudo: {
    blue: "text-blue-600 hover:text-blue-800",
    gray: "text-gray-600 hover:text-gray-800",
    red: "text-red-600 hover:text-red-800",
    white: "text-black-600 hover:text-black-800",
  },
};

export const BUTTON_VIEWS: { [View in ButtonView]: string } = {
  default: "px-4 py-2 rounded border",
  pseudo: "",
};

export const BUTTON_SIZE: {[Size in ButtonSize]: string} = {
  medium: "",
  small: "text-sm"
}
