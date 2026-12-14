# Dynamic Settings

## Dynamic ISF: Logarithmic
**Default:** _Disabled_

!!! danger "Important"
    It is important to enter your information into the Desmos graphs found [here](#logarithmic-desmos-graphs) **before** turning on Logarithmic Dynamic ISF. The default settings work for a majority of users, but not all.  
    
    Use the sliders in Desmos to determine what your Adjustment Factor (AF) should be so that your ProfileISF is used when your glucose is at **_150 mg/dL (8.3 mmol/L)_**.  


!!! tip
    You must first choose `Logarithmic` or `Sigmoid` before any other dynamic features will appear

Activating this feature allows Trio to calculate your [Sensitivity Ratio](./autosens.md#sensitivity-ratio) using the logarithmic dynamic ISF formula, replacing the [Autosens formula](./autosens.md#autosens).

Clinicians sometimes use a "1800-rule" to estimate ISF, where ISF = 1800/TDD for mg/dL/U units (100/TDD for mmol/L/U). Dynamic ISF with the logarithmic formula extends this by continuously tracking 10-day TDD history and weighting recent values ([Weighted TDD](#weighted-average-of-tdd)). Additionally, Weighted TDD is adjusted by a logarithm of the current glucose value such that

$$
Calculated\ Sensitivity =
\frac{1800}
{Weighted\ TDD \times \ln\left(\frac{Glucose}{120-peak} + 1\right) \times AF}
$$

where sensitivity uses mg/dL/U units and $Glucose$ mg/dL units. $AF$ denotes [adjustment factor](#adjustment-factor-logarithmic). $peak$ is the insulin peak time in minutes: 65 for the Rapid-Acting insulin curve and 50 for Ultra-Rapid, unless [Use Custom Peak Time](./additionals.md#use-custom-peak-time) is on, in which case your custom [Insulin Peak Time](./additionals.md#insulin-peak-time) is used.

Here is the same formula for mmol/L, where sensitivity uses mmol/L/U units and $Glucose$ mmol/L units:

$$
Calculated\ Sensitivity =
\frac{100}
{Weighted\ TDD \times \ln\left(\frac{Glucose}{0.0555 \times \left(120-peak\right)} + 1\right) \times AF}
$$

We can then compare this calculated value to the profile and conclude that

$$ Sensitivity\ Ratio = \frac{ProfileISF}{Calculated\ Sensitivity}. $$

The Sensitivity Ratio is then limited by your [Autosens Min](./autosens.md#autosens-min) and [Autosens Max](./autosens.md#autosens-max) settings. If the formula gives a ratio above Autosens Max, Trio uses Autosens Max instead. If it gives one below Autosens Min, Trio uses Autosens Min.

For visual representation, see the [Desmos graphs](#logarithmic-desmos-graphs).

- - -

## Dynamic ISF: Sigmoid
**Default:** _Disabled_

Turning on the Sigmoid Formula setting replaces the default logarithmic formula used to determine your Sensitivity Ratio. The sigmoid (S-shaped) function is used to adjust ISF as glucose moves away from the target. A key difference between the Sigmoid and Logarithmic formulas is that Logarithmic uses the "1800-rule" as baseline, while Sigmoid uses your profile ISF and target glucose.

The [Autosens Min and Max settings](./autosens.md) set the limits for the Sensitivity Ratio, and so for the calculated ISF. The [Sigmoid Adjustment Factor](#sigmoid-adjustment-factor) setting and recent TDD determine how far glucose has to drift from the target glucose to reach the limits. Consequently, the Sigmoid formula still uses TDD history, but it has a secondary role in contrast to its role in the Logarithmic formula.

The exact formula is more complex, but the visualization is simple. See the
[Desmos graphs](#sigmoid-desmos-graphs) below.

!!! warning
    
    It is not recommended to set [Autosens Max](./autosens.md#autosens-max) higher than 150% when using Sigmoid
     
!!! info
    
    As of the publication of this documentation, there has been no empirical data analysis to support the use of Sigmoid for dynamic sensitivity determination.
    
- - -

## Adjustment Factor (Logarithmic)
**Default:** _80%_  
**Setting Limits:** _30%-150%_

Adjustment Factor (AF) allows you to control how quickly and effectively Dynamic ISF responds to changes in glucose levels.

Adjusting this value shifts and steepens the curve of logarithmic Dynamic ISF. Increasing this setting will cause Trio to respond faster to changes in sensitivity, but can also shift the response to new values.

!!! warning
    Please enter your adjustments in the [Desmos graphs](#logarithmic-desmos-graphs) before you change them in the app to verify your adjustments are changing as intended.

!!! warning "Caution"
    
    ***Adjustment Factor (AF) is not a safety limiter***
    
     - Increasing AF means you are telling the system that ALL dynamically calculated ISF values have not been aggressive enough, and you want the system to make them more aggressive.
     - Decreasing AF means you are telling the system that ALL dynamically calculated values are too aggressive, and to make them less so.

- - -

## Sigmoid Adjustment Factor
**Default:** _50%_  
**Setting Limits:** _10%-200%_

The Sigmoid Adjustment Factor (AF) allows you to control the rate in which Trio responds to changes in insulin sensitivity and adjusts at which glucose value you will reach your Autosens Max and Min limits.

Sigmoid Adjustment Factor influences both how much your ISF values change between 2 glucose readings and how quickly you will reach the limits you've set. Increasing this setting increases the rate of change and reduces the range of glucose values between your Autosens Max and Autosens Min limits.

Due to how the curve is calculated, increasing this setting has a different impact than it's Logarithmic counterpart. Please use caution when adjusting this setting.

!!! warning
    Please enter your adjustments in the [Desmos graphs](#sigmoid-desmos-graphs) before you change them in the app to verify your adjustments are changing as intended.

- - -

## Weighted Average of TDD
**Default:** _35%_  
**Setting Limits:** _5%-100%_

This setting adjusts how much weight is given to your recent daily total insulin dose (TDD) when calculating your Sensitivity Ratio using either the Logarithmic or Sigmoid Formulas.

At the default setting, Trio weights your TDD used with 35% of your last 24 hours and 65% of the last 10 days of data.

- Set at **100%** = TDD is composed of 100% the last 24 hours of TDD data + 0% the last 10 days of TDD data
- Set at **35%** (default) = TDD is composed of 35% the last 24 hours of TDD data + 65% the last 10 days of TDD data
- Set at **0%** = TDD is composed of 0% the last 24 hours of TDD data + 100% the last 10 days of TDD data

??? question "Bill has a TDD of 55 U over the last 24 hours. He has had a TDD of 48 U over the last 10 days. His `Weighted Average of TDD` is set at 35%. What TDD is used to calculate his Sensitivity Ratio?"
    
    ??? info "Here's the formula to calculate Weighted Average of TDD:"
    
        $$
        \left(24\ hours\ TDD \times Weighted\ Avg\ of\ TDD\ \% \right) + \left(10\ days\ TDD \times \left( 100 - Weighted\ Avg\ of\ TDD\right)\%\right)
        $$
    
    ??? note "Calculate Bill's Weighted Average of TDD:"
    
        $$
        \left(55 \times 35\%\right) + \left(48 \times \left(100 - 35\right)\%\right) =
        $$
        
        $$
        \left(55 \times 35\%\right) + \left(48 \times 65\%\right) =
        $$
        
        $$
        19.25 + 31.2 = 
        $$
        
        $$
        50.45\ U
        $$
    
    ??? success "Answer"
        Trio will use a TDD of **_50.45 U_** in Bill's Sensitivity Ratio calculation.


As you increase the default to a higher number, the adjusted basal rates will be more influenced by your last 24-hour insulin usage, resulting in more variable changes.

- - -

## Adjust Basal
**Default:** _OFF_

Adjust Basal replaces the sensitivity-based formula normally used by Trio for adjusting your basal rates with a new formula based on your total daily insulin use (TDD). Use this if the current Trio adjustments of basal rates are not adequate.

Turn this setting on to give basal adjustments more agility. Keep this setting off if your basal needs are not highly variable.

**Calculation used if this setting is OFF:**

$$
New\ Basal\ Rate = Current\ Basal\ Rate \times Sensitivity\ Ratio
$$

**Calculation used if this setting is ON:**

$$
Adjust\ Basal\ Ratio = \frac{Weighted\ Average\ of\ TDD}{10\ day\ Average\ of\ TDD}
$$

$$
New\ Basal\ Rate = Current\ Basal\ Rate \times Adjust\ Basal\ Ratio
$$

See [Weighted Average of TDD](#weighted-average-of-tdd) setting to understand how this variable is calculated.

??? question "Bill's TDD has been 55 U over the last 24 hours, and his 10-day average is 48 U. He has set his `Weighted average of TDD` in preferences to 35%. His current profile basal rate is 1.0 U/h. What will his new basal rate be with `Adjust Basal` turned ON?"
    
    ??? info "Here are the formulas you'll need:"
        Weighted Average of TDD:
        
        $$
        \left(24\ hours\ TDD \times Weighted\ Avg\ of\ TDD\ \% \right) + \left(10\ days\ TDD \times \left( 100 - Weighted\ Avg\ of\ TDD\ \right)\%\right)
        $$
        
        Adjust Basal Ratio:
        
        $$
        \frac{Weighted\ Average\ of\ TDD}{10\ day\ Average\ of\ TDD}
        $$
        
        New Basal Rate:
        
        $$
        Current\ Basal\ Rate \times Adjust\ Basal\ Ratio
        $$
        
    ??? note "First, calculate the Weighted Average of TDD:"
    
        $$  
        \left(55 \times 35\%\right) + \left(48 \times \left(100 - 35\right)\%\right) =
        $$
        
        $$
        \left(55 \times 35\%\right) + \left(48 \times 65\%\right) =
        $$
        
        $$
        19.25 + 31.2 =
        $$
        
        $$
        50.45\ U
        $$
    
    ??? note "Next, calculate the Adjust Basal Ratio:"
    
        $$
        \frac{50.45}{48} =
        $$
        
        $$
        1.05
        $$
    
    ??? note "Finally, calculate the New Basal Rate"
    
        $$
        1.0 \times 1.05 =
        $$
        
        $$
        1.05\ U/hr
        $$
    
    ??? success "Answer"
        Adjust Basal will replace Bill's profile basal rate with a new basal rate of **_1.05 U/hr_** for this loop cycle.

- - -

## Logarithmic Desmos Graphs

[Click here to view a graph depicting the logarithmic formula in mg/dL](https://www.desmos.com/calculator/0frb0mvjzr)

[Click here to view a graph depicting the logarithmic formula in mmol/L](https://www.desmos.com/calculator/2iu4cgtqln)

- - -

## Sigmoid Desmos Graphs

[Click here to view a graph depicting the sigmoid formula in mg/dL](https://www.desmos.com/calculator/zhc6k580qm)

[Click here to view a graph depicting the sigmoid formula in mmol/L](https://www.desmos.com/calculator/ihjjxwipbt)

- - -
