// Adapted from GlassDropdownMenu in Liquid Glass UI (MIT, see LICENSE),
// https://github.com/bilalgursen/liquid-glass
// Changes: types removed, Tailwind classes moved to glass-dropdown-menu.css,
// and the glass starts from an anchor of its own instead of the button.
import React, { Children, cloneElement, isValidElement, useContext } from "react";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import {
  GlassPopupAnchor,
  GlassPopupContext,
  GlassPopupSurface,
  useGlassPopup,
} from "./glass-popup";
import "./glass-dropdown-menu.css";

export function GlassDropdownMenu({ children, tempo, ...options }) {
  const popup = useGlassPopup({ opening: "slide", tempo });
  return (
    <Menu {...options}>
      <GlassPopupContext.Provider value={popup}>
        {children}
      </GlassPopupContext.Provider>
    </Menu>
  );
}

/** A plain button: the glass starts at GlassDropdownMenuAnchor, not here. */
export function GlassDropdownMenuTrigger(props) {
  return <MenuTrigger {...props} />;
}

/** Where the glass swells out of and folds back into. Place it with CSS. */
export function GlassDropdownMenuAnchor({ className = "" }) {
  const popup = useContext(GlassPopupContext);
  return (
    <div data-glass-host="" aria-hidden="true" className={className}>
      <GlassPopupAnchor popup={popup} />
    </div>
  );
}

export function GlassDropdownMenuContent({ children, className = "", ...rest }) {
  const popup = useContext(GlassPopupContext);
  return (
    <MenuContent
      data-glass-popup=""
      data-glass-skip=""
      side="top"
      align="center"
      sideOffset={0}
      className={`glass-menu-content ${className}`}
      {...rest}
    >
      <GlassPopupSurface popup={popup} />
      <div data-glass-list="" className="glass-menu-list">
        {/* Each child's place in the queue */}
        {Children.toArray(children).map((child, i) =>
          isValidElement(child)
            ? cloneElement(child, {
                style: { "--glass-i": i, ...child.props.style },
              })
            : child
        )}
      </div>
    </MenuContent>
  );
}

export function GlassDropdownMenuItem({ className = "", ...rest }) {
  return <MenuItem className={`glass-menu-item ${className}`} {...rest} />;
}

export function GlassDropdownMenuSeparator({ className = "", style }) {
  return (
    <MenuSeparator
      data-glass-item=""
      style={style}
      className={`glass-menu-separator ${className}`}
    />
  );
}
