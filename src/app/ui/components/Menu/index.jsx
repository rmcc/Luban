import React from 'react';
import PropTypes from 'prop-types';
import { Menu as AntMenu } from 'antd';

const childrenToItems = (children) => {
    return React.Children.toArray(children)
        .filter(Boolean)
        .map((child, idx) => {
            if (!React.isValidElement(child)) {
                return null;
            }
            const { children: subChildren, title, ...itemProps } = child.props;
            const key = child.key ?? `menu-item-${idx}`;

            if (child.type === AntMenu.Divider) {
                return { type: 'divider', key, ...itemProps };
            }
            if (child.type === AntMenu.SubMenu) {
                return {
                    ...itemProps,
                    key,
                    label: title,
                    children: childrenToItems(subChildren),
                };
            }
            if (child.type === AntMenu.ItemGroup) {
                return {
                    ...itemProps,
                    type: 'group',
                    key,
                    label: title,
                    children: childrenToItems(subChildren),
                };
            }
            return {
                ...itemProps,
                key,
                label: subChildren,
            };
        })
        .filter(Boolean);
};

const Menu = ({ children, items, ...rest }) => (
    <AntMenu
        {...rest}
        items={
            items
            ?? childrenToItems(children)
        }
    />
);

Menu.propTypes = {
    children: PropTypes.node,
    items: PropTypes.array,
};

Menu.Item = AntMenu.Item;
Menu.SubMenu = AntMenu.SubMenu;
Menu.Divider = AntMenu.Divider;
Menu.ItemGroup = AntMenu.ItemGroup;

export default Menu;
