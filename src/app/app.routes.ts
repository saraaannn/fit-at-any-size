import { Routes } from '@angular/router';

// 🌿 Wellness Pages
import { DietPlansComponent } from './pages/diet-plans/diet-plans.component';
import { NutritionComponent } from './pages/nutrition/nutrition.component';
import { HealthyHabitsComponent } from './pages/healthy-habits/healthy-habits.component';
import { MindsetComponent } from './pages/mindset/mindset.component';
import { CommunityComponent } from './pages/community/community.component';

// 🎨 Customization
import { AvatarCustomizerComponent } from './shared/avatar-customizer/avatar-customizer.component';

// 📈 Interactive Tools
import { ProgressTrackerComponent } from './pages/progress-tracker/progress-tracker.component';

// 🏠 Homepage
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  // Homepage
  { path: 'home', component: HomeComponent },

  // Wellness Pages
  { path: 'diet-plans', component: DietPlansComponent },
  { path: 'nutrition', component: NutritionComponent },
  { path: 'healthy-habits', component: HealthyHabitsComponent },
  { path: 'mindset', component: MindsetComponent },
  { path: 'community', component: CommunityComponent },

  // Interactive Tools
  { path: 'progress-tracker', component: ProgressTrackerComponent },

  // Customization
  { path: 'customize-avatar', component: AvatarCustomizerComponent },

  // 🔁 Default Route
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];