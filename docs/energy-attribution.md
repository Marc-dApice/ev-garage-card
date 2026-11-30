# Energy attribution

The card estimates which measured sources account for the incremental EV load. It does not physically trace electricity.

1. Non-EV load is total household load minus charger load when the house sensor includes the EV.
2. Solar is allocated to non-EV load first.
3. Battery discharge and grid import are allocated to the EV, capped at its measured load.
4. Remaining solar fills the remaining EV load.
5. If battery plus grid exceed the EV load, their allocation is proportional.
6. Any shortfall is shown as unattributed rather than invented.

Negative flow, sign convention and W/kW cases are covered by unit tests. Sensor timestamp normalization and schema wiring are Stage 2 tasks.
