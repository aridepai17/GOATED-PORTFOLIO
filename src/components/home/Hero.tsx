import { HeroAvatar } from "./HeroAvatar";
import { HeroInfo } from "./HeroInfo";

export function Hero() {
    return (
        <div className="group/hero">
            <div data-avatar="">
                <HeroAvatar />
            </div>
            <HeroInfo />
        </div>
    );
}
