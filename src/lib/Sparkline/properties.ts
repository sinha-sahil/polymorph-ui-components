export type SparklineKind = 'line' | 'bars';

export type SparklineProperties = MandatorySparklineProperties & OptionalSparklineProperties;

export type MandatorySparklineProperties = {
  values: number[];
};

export type OptionalSparklineProperties = {
  kind?: SparklineKind;
  ariaLabel?: string;
  testId?: string;
  classes?: string;
};
