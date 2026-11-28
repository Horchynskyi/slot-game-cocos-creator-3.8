import { _decorator, Canvas, Component, Node, UITransform, view } from 'cc';
const { ccclass, property, requireComponent, executeInEditMode } = _decorator;

/**
 * Scales the node so it covers the whole visible screen (not just the design
 * resolution), keeping its aspect ratio. Parts that stick out are cropped by the screen.
 */
@ccclass('FullScreenComponent')
@requireComponent(UITransform)
@executeInEditMode
export class FullScreenComponent extends Component {
    @property({ tooltip: 'Keep the node in the center of the screen.' })
    public centerOnScreen = true;

    protected transform: UITransform = null;

    protected onLoad(): void {
        this.transform = this.getComponent(UITransform);
    }

    protected onEnable(): void {
        view.on('canvas-resize', this.updateLayout, this);
        view.on('design-resolution-changed', this.updateLayout, this);
        this.node.on(Node.EventType.SIZE_CHANGED, this.updateLayout, this);

        this.updateLayout();
    }

    protected onDisable(): void {
        view.off('canvas-resize', this.updateLayout, this);
        view.off('design-resolution-changed', this.updateLayout, this);
        this.node.off(Node.EventType.SIZE_CHANGED, this.updateLayout, this);
    }

    public updateLayout() {
        const { width, height } = this.transform.contentSize;

        if (width <= 0 || height <= 0) {
            return;
        }

        // Visible area of the screen in design units (bigger than the design
        // resolution when the screen aspect differs from it).
        const visible = view.getVisibleSize();
        const scale = Math.max(visible.width / width, visible.height / height);

        // Compensate scale of the parents so the result is in screen space.
        const parentScale = this.node.parent?.worldScale;
        const sx = parentScale && parentScale.x !== 0 ? scale / parentScale.x : scale;
        const sy = parentScale && parentScale.y !== 0 ? scale / parentScale.y : scale;

        this.node.setScale(sx, sy, 1);

        if (this.centerOnScreen) {
            const canvas = this.findCanvas();

            if (canvas) {
                this.node.setWorldPosition(canvas.node.worldPosition);
            }
        }
    }

    protected findCanvas(): Canvas | null {
        let node = this.node.parent;

        while (node) {
            const canvas = node.getComponent(Canvas);

            if (canvas) {
                return canvas;
            }

            node = node.parent;
        }

        return null;
    }
}
