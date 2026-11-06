import classNames from 'classnames';
// import _ from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { ReactSortable } from 'react-sortablejs';

import { actions as widgetActions } from '../../flux/widget';

// import { renderWidget } from '../utils';
import styles from './widgets.styl';

interface WidgetListProps {
    tab: string;
    container: string;
    className: string;
    children: Array<React.ReactNode>;
    onDragStart: () => void;
    onDragEnd: () => void;
}

const WidgetList: React.FC<WidgetListProps> = (props) => {
    const { children, className = '', onDragStart, onDragEnd, tab, container } = props;

    const dispatch = useDispatch();
    const actions = {
        updateTabContainer: (value) => dispatch(widgetActions.updateTabContainer(tab, container, value))
    };

    const childrenMap = new Map<string, React.ReactNode>();

    const listItems = React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return null;
        const id = String(child.key || child.props['data-widget-id'] || Math.random().toString());
        childrenMap.set(id, child);
        return id;
    }).filter(Boolean) as unknown as any[];

    return (
        <ReactSortable
            className={classNames(className, styles.widgets)}
            list={listItems}
            setList={(newIds) => {
                const originalIds = listItems.join(',');
                const incomingIds = newIds.map(id => (typeof id === 'object' ? id.id : id)).join(',');

                if (originalIds !== incomingIds) {
                    const sortedNodes = newIds
                        .map(id => childrenMap.get(String(typeof id === 'object' ? id.id : id)))
                        .filter(Boolean);
                    actions.updateTabContainer(sortedNodes);
                }
            }}
            animation={150}
            delay={0} // Touch and hold delay
            group={{
                name: 'primary',
                pull: true,
                put: ['secondary']
            }}
            handle=".sortable-handle" // Drag handle selector within list items
            filter=".sortable-filter" // Selectors that do not lead to dragging
            chosenClass="sortable-chosen" // Class name for the chosen item
            ghostClass="sortable-ghost" // Class name for the drop placeholder
            dataIdAttr="data-widget-id"
            onStart={onDragStart}
            onEnd={onDragEnd}
        >
            {listItems.map(id => (
                <React.Fragment key={String(typeof id === 'object' ? id.id : id)}>
                    {childrenMap.get(String(typeof id === 'object' ? id.id : id))}
                </React.Fragment>
            ))}
        </ReactSortable>
    );
};

WidgetList.propTypes = {
    tab: PropTypes.string.isRequired,
    container: PropTypes.string.isRequired,

    className: PropTypes.string,
    children: PropTypes.array.isRequired,

    // toggleToDefault: PropTypes.func.isRequired,
    onDragStart: PropTypes.func.isRequired,
    onDragEnd: PropTypes.func.isRequired
};

export default WidgetList;
