import { _decorator, Enum, sp } from 'cc';
import { SymbolComponent } from 'db://assets/scripts/basic/components/SymbolComponent';
import { ESymbolMap } from 'db://assets/scripts/enums';
import { SymbolSkeletonDataOptions } from 'db://assets/scripts/gameplay/components/properties/SymbolSkeletonDataOptions';
const { ccclass, property } = _decorator;

@ccclass('SpineSymbolComponent')
export class SpineSymbolComponent extends SymbolComponent<ESymbolMap> {
    @property({ type: Enum(ESymbolMap) })
    public get type() {
        return this._type;
    }

    protected set type(value: ESymbolMap) {
        this.setSymbolType(value);
    }

    protected _type: ESymbolMap = ESymbolMap.WILD;

    @property(sp.Skeleton)
    public skeleton: sp.Skeleton = null;

    @property(SymbolSkeletonDataOptions)
    readonly symbolSkeletonDataOptions: SymbolSkeletonDataOptions =
        new SymbolSkeletonDataOptions();

    protected afterSymbolTypeChanged() {
        const { skeleton, symbolSkeletonDataOptions } = this;

        if (!skeleton) {
            return;
        }

        const option = symbolSkeletonDataOptions.options.find(
            (o) => o.type === this._type,
        );

        const skeletonData =
            option?.skeletonData ?? symbolSkeletonDataOptions.defaultSkeletonData;

        if (skeleton.skeletonData !== skeletonData) {
            skeleton.skeletonData = skeletonData;
        }
    }
}
