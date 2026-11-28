import { _decorator, sp } from 'cc';
import { SymbolAnimationComponent } from 'db://assets/scripts/basic/components/SymbolAnimationComponent';
const { ccclass, property } = _decorator;

@ccclass('SymbolSpineAnimationComponent')
export class SymbolSpineAnimationComponent extends SymbolAnimationComponent {
    @property(sp.Skeleton)
    public skeleton: sp.Skeleton = null;

    @property({ type: [String], tooltip: 'Animations played in a loop.' })
    readonly loopedAnimations: string[] = ['idle', 'spinning'];

    protected currentAnimation = 'idle';

    public play(name: string) {
        this.currentAnimation = name;
        this.playSpine(name);
    }

    public onSymbolTypeChanged(type: unknown) {
        // Skeleton data was swapped: restore the current looped animation,
        // a one-shot animation (win) is not replayed.
        const name = this.isLooped(this.currentAnimation)
            ? this.currentAnimation
            : 'idle';

        this.playSpine(name);
    }

    protected playSpine(name: string) {
        const { skeleton } = this;

        if (!skeleton || !skeleton.skeletonData) {
            return;
        }

        if (!skeleton.findAnimation(name)) {
            skeleton.clearTracks();
            skeleton.setToSetupPose();
            return;
        }

        skeleton.setAnimation(0, name, this.isLooped(name));
    }

    protected isLooped(name: string) {
        return this.loopedAnimations.indexOf(name) !== -1;
    }
}
