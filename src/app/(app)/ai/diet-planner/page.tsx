'use client';
import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiBrain01Icon, FireIcon } from '@hugeicons/core-free-icons';

type Meal = {
  name: string;
  calories: number;
  items: string[];
};

type DietPlan = {
  totalCalories: number;
  macros: {
    protein: { grams: number; percentage: number };
    carbs: { grams: number; percentage: number };
    fats: { grams: number; percentage: number };
  };
  meals: Record<string, Meal>;
};

export default function DietPlannerPage() {
  const [goal, setGoal] = useState('weight_loss');
  const [calories, setCalories] = useState('2000');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<DietPlan | null>(null);

  async function generatePlan() {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/diet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, calories, restrictions: [] })
      });
      const data = await res.json();
      if (data?.data?.plan) setPlan(data.data.plan);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>AI Diet Planner</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>Generate personalized meal plans powered by AI.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem' }}>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '1.5rem' }}>Your Preferences</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Primary Goal</label>
            <select value={goal} onChange={e => setGoal(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #E2E8F0', outline: 'none' }}>
              <option value="weight_loss">Weight Loss</option>
              <option value="maintenance">Maintenance</option>
              <option value="muscle_gain">Muscle Gain</option>
            </select>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Target Calories (kcal)</label>
            <input type="number" value={calories} onChange={e => setCalories(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #E2E8F0', outline: 'none', boxSizing: 'border-box' }} />
          </div>

          <button onClick={generatePlan} disabled={loading} style={{ width: '100%', padding: '0.85rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <HugeiconsIcon icon={AiBrain01Icon} size={20} color="white" />
            {loading ? 'Generating...' : 'Generate Plan'}
          </button>
        </div>

        {plan && (
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>Your Meal Plan</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#FEF2F2', padding: '0.5rem 1rem', borderRadius: '99px' }}>
                <HugeiconsIcon icon={FireIcon} size={18} color="#EF4444" />
                <span style={{ color: '#EF4444', fontWeight: 700, fontSize: '0.875rem' }}>{plan.totalCalories} kcal</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Protein</div>
                <div style={{ color: '#0F172A', fontWeight: 700, fontSize: '1.1rem' }}>{plan.macros.protein.grams}g <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>({plan.macros.protein.percentage}%)</span></div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Carbs</div>
                <div style={{ color: '#0F172A', fontWeight: 700, fontSize: '1.1rem' }}>{plan.macros.carbs.grams}g <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>({plan.macros.carbs.percentage}%)</span></div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Fats</div>
                <div style={{ color: '#0F172A', fontWeight: 700, fontSize: '1.1rem' }}>{plan.macros.fats.grams}g <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>({plan.macros.fats.percentage}%)</span></div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {Object.entries(plan.meals).map(([key, meal]) => (
                <div key={key} style={{ padding: '1.25rem', border: '1px solid #E2E8F0', borderRadius: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A', textTransform: 'capitalize' }}>{meal.name}</div>
                    <div style={{ fontSize: '0.875rem', color: '#0D9488', fontWeight: 600 }}>{meal.calories} kcal</div>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#475569', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {meal.items.map((item: string, i: number) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
