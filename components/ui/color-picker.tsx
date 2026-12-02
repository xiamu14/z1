"use client";

import * as React from "react";
import type {
  ColorAreaProps as AriaColorAreaProps,
  ColorSliderProps as AriaColorSliderProps,
  ColorSwatchPickerItemProps as AriaColorSwatchPickerItemProps,
  ColorSwatchPickerProps as AriaColorSwatchPickerProps,
  ColorSwatchProps as AriaColorSwatchProps,
  ColorThumbProps as AriaColorThumbProps,
  SliderTrackProps as AriaSliderTrackProps,
} from "react-aria-components";
import {
  ColorArea as AriaColorArea,
  ColorField as AriaColorField,
  ColorPicker as AriaColorPicker,
  ColorSlider as AriaColorSlider,
  ColorSwatch as AriaColorSwatch,
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem as AriaColorSwatchPickerItem,
  ColorThumb as AriaColorThumb,
  SliderTrack as AriaSliderTrack,
  ColorPickerStateContext,
  composeRenderProps,
  parseColor,
} from "react-aria-components";

import { cn } from "@/utils/cn";

const ColorField = AriaColorField;
const ColorPicker = AriaColorPicker;

function ColorSlider({ className, ...props }: AriaColorSliderProps) {
  return (
    <AriaColorSlider
      className={composeRenderProps(className, (renderClassName) =>
        cn("py-1", renderClassName)
      )}
      {...props}
    />
  );
}

function ColorArea({ className, ...props }: AriaColorAreaProps) {
  return (
    <AriaColorArea
      className={composeRenderProps(className, (renderClassName) =>
        cn("h-[232px] w-full rounded-lg", renderClassName)
      )}
      {...props}
    />
  );
}

function SliderTrack({ className, style, ...props }: AriaSliderTrackProps) {
  const trackStyle = React.useCallback(
    ({ defaultStyle }: { defaultStyle: React.CSSProperties }) => ({
      ...style,
      background: `${defaultStyle.background},
        repeating-conic-gradient(
          #fff 0 90deg,
          rgba(0,0,0,.3) 0 180deg) 
        0% -25%/6px 6px`,
    }),
    [style]
  );

  return (
    <AriaSliderTrack
      className={composeRenderProps(className, (renderClassName) =>
        cn("h-2 w-full rounded-full", renderClassName)
      )}
      style={trackStyle}
      {...props}
    />
  );
}

function ColorThumb({ className, ...props }: AriaColorThumbProps) {
  return (
    <AriaColorThumb
      className={composeRenderProps(className, (renderClassName) =>
        cn(
          "ring-stroke-white-0 z-50 size-3 rounded-full ring-2",
          renderClassName
        )
      )}
      {...props}
    />
  );
}

function ColorSwatchPicker({
  className,
  ...props
}: AriaColorSwatchPickerProps) {
  return (
    <AriaColorSwatchPicker
      className={composeRenderProps(className, (renderClassName) =>
        cn("flex w-full flex-wrap gap-1", renderClassName)
      )}
      {...props}
    />
  );
}

function ColorSwatchPickerItem({
  className,
  ...props
}: AriaColorSwatchPickerItemProps) {
  return (
    <AriaColorSwatchPickerItem
      className={composeRenderProps(className, (renderClassName) =>
        cn(
          "group/swatch-item cursor-pointer p-1 focus:outline-none",
          renderClassName
        )
      )}
      {...props}
    />
  );
}

function ColorSwatch({ className, style, ...props }: AriaColorSwatchProps) {
  const swatchStyle = React.useCallback(
    ({ defaultStyle }: { defaultStyle: React.CSSProperties }) => ({
      ...style,
      background: `${defaultStyle.background},
      repeating-conic-gradient(
        #fff 0 90deg,
        rgba(0,0,0,.3) 0 180deg) 
      0% -25%/6px 6px`,
    }),
    [style]
  );

  return (
    <AriaColorSwatch
      className={composeRenderProps(className, (renderClassName) =>
        cn(
          "border-stroke-white-0 size-4 rounded-full group-data-[selected=true]/swatch-item:border-2 group-data-[selected=true]/swatch-item:ring-[1.5px]",
          renderClassName
        )
      )}
      style={swatchStyle}
      {...props}
    />
  );
}

const EyeDropperButton = React.forwardRef<
  HTMLButtonElement,
  React.HTMLAttributes<HTMLButtonElement>
>(({ ...rest }, forwardedRef) => {
  const state = React.useContext(ColorPickerStateContext);

  const handleClick = React.useCallback(() => {
    if (!state) {
      return;
    }
    // @ts-expect-error EyeDropper API is not yet in standard TypeScript DOM lib
    new EyeDropper()
      .open()
      .then((result: { sRGBHex: string }) =>
        state.setColor(parseColor(result.sRGBHex))
      );
  }, [state]);

  // @ts-expect-error EyeDropper API is not yet in standard TypeScript DOM lib
  if (typeof EyeDropper === "undefined" || !state) {
    return null;
  }

  return (
    <button
      aria-label="Eye dropper"
      onClick={handleClick}
      ref={forwardedRef}
      type="button"
      {...rest}
    />
  );
});
EyeDropperButton.displayName = "EyeDropperButton";

export {
  ColorArea as Area,
  ColorField as Field,
  ColorPicker as Root,
  ColorSlider as Slider,
  ColorSwatch as Swatch,
  ColorSwatchPicker as SwatchPicker,
  ColorSwatchPickerItem as SwatchPickerItem,
  ColorThumb as Thumb,
  EyeDropperButton,
  SliderTrack,
};
