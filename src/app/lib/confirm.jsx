import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { createRoot } from 'react-dom/client';
import Confirm from '../ui/components/Confirm';
import i18n from './i18n';

class ConfirmHOC extends PureComponent {
    static propTypes = {
        removeContainer: PropTypes.func.isRequired,
        container: PropTypes.object,
        onConfirm: PropTypes.func,
        onCancel: PropTypes.func,
        btnConfirm: Confirm.propTypes.btnConfirm,
        btnCancel: Confirm.propTypes.btnCancel
    };

    handleConfirm() {
        setTimeout(async () => {
            await this.props.removeContainer();
            this.props.onConfirm();
        });
    }

    handleCancel() {
        setTimeout(async () => {
            await this.props.removeContainer();
            this.props.onCancel();
        });
    }

    render() {
        return (
            <Confirm
                {...this.props}
                btnConfirm={{
                    text: i18n._('key-Modal/Common-OK'),
                    ...this.props.btnConfirm,
                    onClick: this.handleConfirm
                }}
                btnCancel={{
                    text: i18n._('key-Modal/Common-Cancel'),
                    ...this.props.btnCancel,
                    onClick: this.handleCancel
                }}
            />
        );
    }
}

export default (options) => new Promise((resolve) => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const root = createRoot(container);

    const props = {
        ...options,
        onConfirm: () => {
            resolve(true);
        },
        onCancel: () => {
            resolve(false);
        },
        container: container,
        removeContainer: async () => {
            await root.unmount();
            container.remove();
        }
    };

    root.render(<ConfirmHOC {...props} />);
});
