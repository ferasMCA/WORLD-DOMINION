
export type InfrastructureType =
  | "road"
  | "railway"
  | "airport"
  | "seaport"
  | "bridge"
  | "tunnel"
  | "public_transport";

export interface InfrastructureProject {
  id: string;
  name: string;
  type: InfrastructureType;
  constructionCost: number;
  maintenanceCost: number;
  completion: number;
  capacity: number;
  condition: number;
  employmentCreated: number;
  economicImpact: number;
}

export interface InfrastructureSystem {
  countryId: string;
  infrastructureBudget: number;
  projects: InfrastructureProject[];
}

export interface InfrastructureReport {
  countryId: string;
  totalProjects: number;
  completedProjects: number;
  ongoingProjects: number;
  totalConstructionValue: number;
  annualMaintenanceCost: number;
  averageCondition: number;
  totalCapacity: number;
  employmentCreated: number;
  economicImpact: number;
  budgetBalance: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateInfrastructureProject(
  project: InfrastructureProject
): boolean {
  return (
    project.id.trim().length > 0 &&
    project.name.trim().length > 0 &&
    project.constructionCost >= 0 &&
    project.maintenanceCost >= 0 &&
    project.completion >= 0 &&
    project.completion <= 100 &&
    project.capacity >= 0 &&
    project.condition >= 0 &&
    project.condition <= 100 &&
    project.employmentCreated >= 0 &&
    project.economicImpact >= 0
  );
}

export function calculateInfrastructureReport(
  system: InfrastructureSystem
): InfrastructureReport {
  const projects = system.projects.filter(
    validateInfrastructureProject
  );

  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (project) => project.completion >= 100
  ).length;

  const ongoingProjects = projects.filter(
    (project) =>
      project.completion > 0 &&
      project.completion < 100
  ).length;

  const totalConstructionValue = projects.reduce(
    (sum, project) =>
      sum + project.constructionCost *
      (project.completion / 100),
    0
  );

  const annualMaintenanceCost = projects.reduce(
    (sum, project) => sum + project.maintenanceCost,
    0
  );

  const averageCondition =
    totalProjects > 0
      ? projects.reduce(
          (sum, project) => sum + project.condition,
          0
        ) / totalProjects
      : 0;

  return {
    countryId: system.countryId,
    totalProjects,
    completedProjects,
    ongoingProjects,
    totalConstructionValue,
    annualMaintenanceCost,
    averageCondition: Number(averageCondition.toFixed(2)),
    totalCapacity: projects.reduce(
      (sum, project) => sum + project.capacity,
      0
    ),
    employmentCreated: projects.reduce(
      (sum, project) => sum + project.employmentCreated,
      0
    ),
    economicImpact: projects.reduce(
      (sum, project) => sum + project.economicImpact,
      0
    ),
    budgetBalance:
      system.infrastructureBudget - annualMaintenanceCost
  };
}

export function advanceConstruction(
  project: InfrastructureProject,
  monthlyBudget: number
): InfrastructureProject {
  if (
    project.completion >= 100 ||
    monthlyBudget <= 0 ||
    project.constructionCost <= 0
  ) {
    return { ...project };
  }

  const remainingCost =
    project.constructionCost *
    (1 - project.completion / 100);

  const spending = Math.min(monthlyBudget, remainingCost);

  const progress = (
    spending / project.constructionCost
  ) * 100;

  return {
    ...project,
    completion: clamp(project.completion + progress),
    economicImpact:
      project.economicImpact +
      (progress / 100) * project.economicImpact
  };
}

export function calculateMaintenanceRequirement(
  projects: InfrastructureProject[]
): number {
  return projects
    .filter(validateInfrastructureProject)
    .reduce((sum, project) => {
      const deterioration = 100 - project.condition;

      return sum +
        project.maintenanceCost *
        (1 + deterioration / 100);
    }, 0);
}

export function updateInfrastructureCondition(
  project: InfrastructureProject,
  maintenanceInvestment: number,
  deteriorationRate: number
): InfrastructureProject {
  const maintenanceEffect =
    project.maintenanceCost > 0
      ? (maintenanceInvestment / project.maintenanceCost) * 10
      : 0;

  return {
    ...project,
    condition: clamp(
      project.condition -
      Math.max(0, deteriorationRate) +
      maintenanceEffect
    )
  };
}
